import {
  GeoStylerBooleanFunction,
  GeoStylerFunction, GeoStylerGeometryFunction,
  GeoStylerNumberFunction,
  GeoStylerStringFunction
} from './functions';

/**
 * The special character to use to indicate a line break.
 */
export type newlineToken = '/n';

/**
 * The ScaleDenominator defines a range of scales.
 */
export interface ScaleDenominator {
  /**
   * Minimum value of the ScaleDenominator. The value is inclusive.
   *
   */
  min?: Expression<number>;
  /**
   * Maximum value of the ScaleDenominator. The value is exclusive.
   */
  max?: Expression<number>;
}

/**
 * Expression that evaluates to the result of a function
 * call on a list of argument expressions.
 */
export interface FunctionCall<T> {
  name: T extends string ? GeoStylerStringFunction['name'] :
    T extends number ? GeoStylerNumberFunction['name'] :
    T extends boolean ? GeoStylerBooleanFunction['name'] :
    GeoStylerGeometryFunction['name'];
  args: Expression<PropertyType>[];
};

/**
 * Expressions can be a literal value, a property name or a function call.
 */
export type Expression<T extends PropertyType> =
  T extends string ? GeoStylerStringFunction | T :
  T extends number ? GeoStylerNumberFunction | T :
  T extends boolean ? GeoStylerBooleanFunction | T :
  T extends Geometry ? GeoStylerGeometryFunction | T :
  T;

/**
 * The type of the Style.
 */
export type StyleType = 'Point' | 'Fill' | 'Line' | 'Raster';

/**
 * A representation of geometry.
 */
export type Geometry = unknown;

/**
 * A datatype of a property of the data.
 */
export type PropertyType = string | number | boolean | Geometry | unknown;

/**
 * The possible Operators used for comparison Filters.
 */
export type ComparisonOperator = '==' | '*=' | '!=' | '<' | '<=' | '>' | '>=' | '<=x<=';

/**
 * The possible Operators used for combination Filters.
 */
export type CombinationOperator = '&&' | '||';

/**
 * The Operator used for negation Filters.
 */
export type NegationOperator = '!';

/**
 * All operators.
 */
export type Operator = ComparisonOperator | CombinationOperator | NegationOperator;

/**
 * A Filter that checks if a property is in a range of two values (inclusive).
 */
export type RangeFilter = [
  '<=x<=',
  Expression<string>,
  Expression<number>,
  Expression<number>
];

/**
 * A ComparisonFilter compares two values.
 * If the first argument is a GeoStylerFunction it will be evaluated it.
 * If it is a string it will be treated as key of an object.
 */
export type ComparisonFilter = [
  ComparisonOperator,
  Expression<string | number | boolean | null>,
  Expression<string | number | boolean | null>
] | RangeFilter;

/**
 * A CombinationFilter combines N Filters with a logical OR / AND operator.
 */
export type CombinationFilter = [
  CombinationOperator,
  ...Filter[]
];

/**
 * A NegationFilter negates a given Filter.
 */
export type NegationFilter = [
  NegationOperator,
  Filter
];

export type Filter = ComparisonFilter | NegationFilter | CombinationFilter | Expression<boolean>;

/**
 * The kind of the Symbolizer
 */
export type SymbolizerKind = 'Fill' | 'Icon' | 'Line' | 'Text' | 'Mark' | 'Raster';

/**
 * A Symbolizer describes the style representation of geographical data.
 */
export interface BaseSymbolizer {
  /**
   * Describes the type of the kind of the Symbolizer.
   */
  kind: SymbolizerKind;
  /**
   * A color defined as a hex-color string.
   */
  color?: Expression<string>;
  /**
   * Determines the total opacity for the Symbolizer.
   * A value between 0 and 1. 0 is none opaque and 1 is full opaque.
   */
  opacity?: Expression<number>;
  /**
   * Defines whether the Symbolizer should be visible or not.
   */
  visibility?: Expression<boolean>;
  /**
   * Defines which geometry to take or how to apply the geometry to this symbolizer.
   */
  geometry?: Expression<Geometry|string>;
}

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-symbol-icon-translate-anchor
 */
export type OffsetAnchorType = 'map' | 'viewport';

/**
 * A PointSymbolizer describes the style representation of POINT data.
 */
export interface BasePointSymbolizer extends BaseSymbolizer {
  /**
   * This is a property relevant if using tiled datasets.
   * If true, the symbols will not cross tile edges to avoid mutual collisions.
   */
  avoidEdges?: Expression<boolean>;
  /**
   * The offset of the Symbolizer as [x, y] coordinates. Positive values indicate
   * right and down, while negative values indicate left and up.
   */
  offset?: [Expression<number>, Expression<number>];
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-symbol-icon-translate-anchor
   */
  offsetAnchor?: Expression<OffsetAnchorType>;
  /**
   * Part of the Symbolizer placed closest to the anchor position of the label/icon/mark.
   * This may conflict with a set offset.
   */
  anchor?: Expression<AnchorType>;
}

/**
 * Template literal to be more precise on what a font specification of a wellknownname can look like.
 * font-based symbols following Geotools/Geoserver syntax: ttf://<font name>#<hex code>
 */
export type FontSpec = `ttf://${string}#0x${string}`;

/**
 * Supported WellKnownNames
 * Note that due to TypeScript limitations any string will be valid for this type; this will not change
 * until regexp or equivalent is supported, see:
 * https://github.com/microsoft/TypeScript/issues/6579
 *
 */
export type WellKnownName = 'arrow' | 'arrowhead' | 'asterisk_fill' | 'backslash' | 'circle' | 'cross' | 'cross2'
| 'cross_fill' | 'decagon' | 'diagonal_half_square' | 'diamond' | 'equilateral_triangle'
| 'filled_arrowhead' | 'half_arc' | 'half_square' | 'heart' | 'hexagon' | 'horline' | 'left_half_triangle'
| 'line' | 'octagon' | 'parallelogram_left' | 'parallelogram_right' | 'pentagon' | 'quarter_arc'
| 'quarter_circle' | 'quarter_square' | 'right_half_triangle' | 'rounded_square' | 'semi_circle'
| 'shield' | 'slash'| 'square' | 'square_with_corners' | 'star' | 'star_diamond' | 'third_arc' | 'third_circle'
| 'trapezoid' | 'triangle' | 'x'
| 'shape://vertline' | 'shape://horline' | 'shape://slash' | 'shape://backslash' | 'shape://dot' | 'shape://plus'
| 'shape://times' | 'shape://oarrow' | 'shape://carrow'
| 'brush://dense1' | 'brush://dense2' | 'brush://dense3' | 'brush://dense4' | 'brush://dense5' | 'brush://dense6'
| 'brush://dense7'
| FontSpec;

/**
 * Unit that defines how to handle the corresponding symbolizer property.
 * Default should be pixel in your parser.
 * 'px' => pixel
 * 'm' => meter
 */
export type DistanceUnit = 'px' | 'm';

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-circle-circle-pitch-alignment
 */
export type MarkPitchAlignmentType = 'map' | 'viewport';

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-circle-circle-pitch-scale
 */
export type PitchScaleType = 'map' | 'viewport';

/**
 * MarkSymbolizer describes the style representation of POINT data, if styled as
 * with a regular geometry.
 */
export interface MarkSymbolizer extends BasePointSymbolizer {
  kind: 'Mark';
  /**
   * The WellKnownName of the MarkSymbolizer.
   */
  wellKnownName: WellKnownName;
  /**
   * The radius of the Symbolizer. Values describing the full size of the Symbolizer
   * have to be divided by two (pixels if radiusUnit is not defined).
   */
  radius?: Expression<number>;
  /**
   * Unit to use for the radius.
   */
  radiusUnit?: DistanceUnit;
  /**
   * The rotation of the Symbolizer in degrees. Value should be between 0 and 360.
   */
  rotate?: Expression<number>;
  /**
   * The opacity of the fill. A value between 0 and 1.
   * 0 is none opaque and 1 is full opaque.
   */
  fillOpacity?: Expression<number>;
  /**
   * The color of the stroke represented as a hex-color string.
   */
  strokeColor?: Expression<string>;
  /**
   * The opacity of the stroke. A value between 0 and 1.
   * 0 is none opaque and 1 is full opaque.
   */
  strokeOpacity?: Expression<number>;
  /**
   * The width of the stroke (pixels if strokeWidthUnit is not defined).
   */
  strokeWidth?: Expression<number>;
  /**
   * Unit to use for the strokeWidth.
   */
  strokeWidthUnit?: DistanceUnit;
  /**
  * Encodes a dash pattern as an array of numbers. Odd-indexed numbers (first,
  * third, etc) determine the length in pixels to draw the line, and even-indexed
  * numbers (second, fourth, etc) determine the length in pixels to blank out
  * the line.
  * If the array is empty, no dash pattern will be applied.
  */
  strokeDasharray?: Expression<number>[];
  /**
   * Amount to blur the Symbolizer. 1 blurs the Symbolizer such that only the
   * centerpoint has full opacity. Mostly relevant for circles.
   */
  blur?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-circle-circle-pitch-alignment
   */
  pitchAlignment?: Expression<MarkPitchAlignmentType>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#paint-circle-circle-pitch-scale
   */
  pitchScale?: Expression<PitchScaleType>;
}

export type AnchorType = 'center' | 'left' | 'right' | 'top' | 'bottom' | 'top-left' |
'top-right' | 'bottom-left' | 'bottom-right';

/**
 * Determines how labels are placed relative to their geometry.
 * Possible values are 'point' (places labels at points), 'line' (places labels
 * along lines), and 'line-center' (places labels at the center of lines).
 */
export type PlacementType = 'point' | 'line' | 'line-center';

/**
 * Text justification option to align the text.
 */
export type JustifyType = 'left' | 'center' | 'right';

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-text-pitch-alignment
 */
export type PitchAlignmentType = 'map' | 'viewport' | 'auto';

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-text-rotation-alignment
 */
export type RotationAlignmentType = 'map' | 'viewport' | 'auto';

/**
 * Specifies how to capitalize text, similar to the CSS text-transform property.
 */
export type TransformType = 'none' | 'uppercase' | 'lowercase';

/**
 * Specifies whether a font should be styled with a normal, italic, or oblique
 * face from its font-family.
 */
export type FontStyleType = 'normal' | 'italic' | 'oblique';

/**
 * Specifies the weight (or boldness) of the font. The weights available depend
 * on the font-family you are using.
 */
export type FontWeightType = 'normal' | 'bold';

/**
 * The TextSymbolizer describes the style representation of point data, if styled
 * with a text.
 */
export interface TextSymbolizer extends BasePointSymbolizer {
  kind: 'Text';
  /**
   * If true, the text will be visible even if it collides with other previously
   * drawn symbols.
   */
  allowOverlap?: Expression<boolean>;
  /**
   * Template string where {{PROPERTYNAME}} can be used to be replaced by values
   * from the dataset.
   * e.g.: "Name {{country_name}}"
   */
  label?: Expression<string>;
  /**
   * An Array of fonts. Comparable to https://www.w3schools.com/cssref/pr_font_font-family.asp
   */
  font?: Expression<string>[];
  /**
   * The halo's fadeout distance towards the outside.
   */
  haloBlur?: Expression<number>;
  /**
   * The color of the text's halo, which helps it stand out from backgrounds
   * represented as a hex-color string.
   */
  haloColor?: Expression<string>;
  /**
   * Distance of halo to the font outline (pixels if haloWidthUnit is not defined).
   */
  haloWidth?: Expression<number>;
  /**
   * Unit to use for the haloWidth.
   */
  haloWidthUnit?: DistanceUnit;
  /**
   * The opacity of the halo. A value between 0 and 1.
   * 0 means no opacity (i.e. transparent) and 1 is fully opaque.
   */
  haloOpacity?: Expression<number>;
  /**
   * Text justification option to align the text.
   */
  justify?: Expression<JustifyType>;
  /**
   * If true, the text will be kept upright.
   */
  keepUpright?: Expression<boolean>;
  /**
   * Sets the spacing between text characters (pixels if letterSpacingUnit is not defined).
   */
  letterSpacing?: Expression<number>;
  /**
   * Unit to use for the letterSpacing.
   */
  letterSpacingUnit?: DistanceUnit | 'em';
  /**
   * Sets the line height (pixels if lineHeightUnit is not defined).
   * 'em' -> fontsize
   */
  lineHeight?: Expression<number>;
  /**
   * Unit to use for the lineHeight.
   * 'em' -> fontsize
   */
  lineHeightUnit?: DistanceUnit | 'em';
  /**
   * Maximum angle change between adjacent characters in degrees.
   */
  maxAngle?: Expression<number>;
  /**
   * The maximum line width for text wrapping.
   */
  maxWidth?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * If true, icons will display without their corresponding text when the text
   * collides with other symbols and the icon does not.
   */
  optional?: Expression<boolean>;
  /**
   * Size of the additional area around the text bounding box used for detecting
   * symbol collisions.
   */
  padding?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-text-pitch-alignment
   */
  pitchAlignment?: Expression<PitchAlignmentType>;
  /**
   * The rotation of the Symbolizer in degrees. Value should be between 0 and 360.
   */
  rotate?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-text-rotation-alignment
   */
  rotationAlignment?: Expression<RotationAlignmentType>;
  /**
   * The fontsize (pixels if sizeUnit is not defined).
   */
  size?: Expression<number>;
  /**
   * Unit to use for the size. If missing, pixels are assumed.
   */
  sizeUnit?: DistanceUnit;
  /**
   * Specifies how to capitalize text, similar to the CSS text-transform property.
   */
  transform?: Expression<TransformType>;
  /**
   * Specifies whether a font should be styled with a normal, italic, or oblique
   * face from its font-family.
   */
  fontStyle?: Expression<FontStyleType>;
  /**
   * Specifies the weight (or boldness) of the font. The weights available depend
   * on the font-family you are using.
   */
  fontWeight?: Expression<FontWeightType>;
  /**
   * Specifies label placement relative to its geometry.
   */
  placement?: Expression<PlacementType>;
  /**
   * If placement is 'line', it makes the renderer offset the text parallel to the line,
   * at the given distance. Positive values generate an offset
   * parallel to the line on the left hand side, negative values on the right hand side.
   */
  perpendicularOffset?: Expression<number>;
  /**
   * Repeat the label with the given distance between repeats in pixels.
   * Should only be used for 'line' placement.
   */
  repeat?: Expression<number>;
  /**
   * Wrap the text to not exceed the given length in pixels.
   */
  wrap?: number;
  /**
   * The priority of the label when it competes with other labels for space.
   * Labels with a higher priority are placed first.
   */
  priority?: Expression<number>;
  /**
   * A graphic displayed behind the label text, e.g. a highway shield.
   */
  graphic?: PointSymbolizer;
  /**
   * Property relevant for SLD (GeoServer VendorOption `graphic-resize`).
   * How the `graphic` is resized to fit the label text.
   */
  graphicResize?: Expression<GraphicResizeType>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `graphic-margin`).
   * Space in pixels between the label text and the resized `graphic`,
   * in clockwise order: top, right, bottom, left.
   */
  graphicMargin?: [Expression<number>, Expression<number>, Expression<number>, Expression<number>];
  /**
   * Property relevant for SLD (GeoServer VendorOption `group`).
   * If true, the geometries with the same label are grouped and labeled once.
   */
  group?: Expression<boolean>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `labelAllGroup`).
   * If true, every line of a group that cannot be merged into one line is labeled.
   * Requires `group`.
   */
  labelAllGroup?: Expression<boolean>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `spaceAround`).
   * Minimum distance in pixels between this label and the labels already placed.
   * Negative values allow labels to overlap by that amount.
   * Unlike `padding`, only the label being placed is padded.
   */
  spaceAround?: Expression<number>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `maxDisplacement`).
   * Maximum distance in pixels a label may be moved from its position to avoid
   * other labels.
   */
  maxDisplacement?: Expression<number>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `partials`).
   * If true, labels that only partially fit inside the rendered area are drawn.
   */
  partials?: Expression<boolean>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `followLine`).
   * If true, a label on a line follows the curves of the line.
   */
  followLine?: Expression<boolean>;
  /**
   * Property relevant for SLD (GeoServer VendorOption `goodnessOfFit`).
   * Minimum share of the label, from 0 to 1, that has to be inside a polygon
   * for the label to be drawn.
   */
  goodnessOfFit?: Expression<number>;
}

/**
 * Property relevant for SLD (GeoServer VendorOption `graphic-resize`).
 * 'proportional' keeps the aspect ratio of the graphic, 'stretch' fits it to the
 * width and height of the label.
 */
export type GraphicResizeType = 'none' | 'proportional' | 'stretch';

/**
 * Configuration for a sprite image.
 */
export interface Sprite {
  /**
   * A path/URL to the sprite image file.
   */
  source: Expression<string>;
  /**
   * The starting position of the sprite to cut out. Origing [0, 0] is top left in pixels.
   */
  position: [Expression<number>, Expression<number>];
  /**
   * The size of the sprite [width, height] in pixels.
   */
  size: [Expression<number>, Expression<number>];
}

/**
 * An optional configuration for the image format as MIME type.
 * This might be needed if the image(path) has no filending specified. e.g. http://myserver/getImage
 */
export type FormatType = `image/${'png' | 'jpg' | 'jpeg' | 'gif' | 'svg+xml'}`;

/**
 * Property relevant for mapbox-styles.
 * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-icon-text-fit
 */
export type TextFitType = 'none' | 'width' | 'height' | 'both';

/**
 * An IconSymbolizer describes the style representation of POINT data if styled
 * with a specific icon.
 */
export interface IconSymbolizer extends BasePointSymbolizer {
  kind: 'Icon';
  /**
   * If true, the icon will be visible even if it collides with other previously
   * drawn symbols.
   */
  allowOverlap?: Expression<boolean>;
  /**
   * The halo's fadeout distance towards the outside.
   */
  haloBlur?: Expression<number>;
  /**
   * The color of the icons halo, which helps it stand out from backgrounds represented
   * as a hex-color string.
   */
  haloColor?: Expression<string>;
  /**
   * Distance of halo to the icons outline (pixels if haloWidthUnit is not defined).
   */
  haloWidth?: Expression<number>;
  /**
   * Unit to use for the haloWidth.
   */
  haloWidthUnit?: DistanceUnit;
  /**
   * The opacity of the halo. A value between 0 and 1.
   * 0 means no opacity (i.e. transparent)  and 1 is fully opaque.
   */
  haloOpacity?: Expression<number>;
  /**
   * A path/URL to the icon image file or a {@link Sprite} configuration.
   */
  image?: Expression<string> | Sprite;
  /**
   * An optional configuration for the image format as MIME type.
   * This might be needed if the image(path) has no filending specified. e.g. http://myserver/getImage
   */
  format?: Expression<FormatType>;
  /**
   * If true, the icon will be kept upright.
   */
  keepUpright?: Expression<boolean>;
  /**
   * Property relevant for mapbox-styles.
   * If true, text will display without their corresponding icons when the icon
   * collides with other symbols and the text does not.
   */
  optional?: Expression<boolean>;
  /**
   * Size of the additional area around the icon used for detecting symbol collisions.
   */
  padding?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-icon-pitch-alignment
   */
  pitchAlignment?: Expression<PitchAlignmentType>;
  /**
   * The rotation of the Symbolizer in degrees. Value should be between 0 and 360.
   */
  rotate?: Expression<number>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-icon-rotation-alignment
   */
  rotationAlignment?: Expression<RotationAlignmentType>;
  /**
   * The Symbolizer size (pixels if sizeUnit is not defined).
   */
  size?: Expression<number>;
  /**
   * Unit to use for the size.
   */
  sizeUnit?: DistanceUnit;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-icon-text-fit
   */
  textFit?: Expression<TextFitType>;
  /**
   * Property relevant for mapbox-styles.
   * Compare https://docs.mapbox.com/mapbox-gl-js/style-spec/#layout-symbol-icon-text-fit-padding
   */
  textFitPadding?: [Expression<number>, Expression<number>, Expression<number>, Expression<number>];
}

/**
 * A FillSymbolizer describes the style representation of POLYGON data.
 */
export interface FillSymbolizer extends BaseSymbolizer {
  kind: 'Fill';
  /**
   * Whether the fill should be antialiased or not .
   */
  antialias?: Expression<boolean>;
  /**
   * The opacity of the fill. A value between 0 and 1.
   * 0 is none opaque and 1 is full opaque.
   */
  fillOpacity?: Expression<number>;
  /**
   * The outline color as a hex-color string. Matches the value of fill-color if
   * unspecified.
   */
  outlineColor?: Expression<string>;
  /**
   * The opacity of the outline. A value between 0 and 1.
   * 0 is none opaque and 1 is full opaque.
   */
  outlineOpacity?: Expression<number>;
  /**
   * The outline width (pixels if outlineWidthUnit is not defined).
   */
  outlineWidth?: Expression<number>;
  /**
   * The Captype for the outLine.
   */
  outlineCap?: Expression<CapType>;
  /**
   * The JoinType for the outLine.
   */
  outlineJoin?: Expression<JoinType>;
  /**
   * Unit to use for the outlineWidth.
   */
  outlineWidthUnit?: DistanceUnit;
  /**
   * Encodes a dash pattern as an array of numbers. Odd-indexed numbers (first,
   * third, etc) determine the length in pixels to draw the line, and even-indexed
   * numbers (second, fourth, etc) determine the length in pixels to blank out
   * the line. Default is an unbroken line.
   */
  outlineDasharray?: Expression<number>[];
  /**
   * Renders the fill of the polygon with a repeated pattern of PointSymbolizer.
   */
  graphicFill?: PointSymbolizer;
  /**
   * Size of the additional area around the repeated graphic fill symbolizer.
   */
  graphicFillPadding?: [Expression<number>, Expression<number>, Expression<number>, Expression<number>];
}

/**
 * The Types that are allowed in a graphic
 */
export type GraphicType = 'Mark' | 'Icon';

/**
 * Determines how lines are rendered at their ends.
 * Possible values are butt (sharp square edge), round (rounded edge),
 * and square (slightly elongated square edge).
 */
export type CapType = 'butt' | 'round' | 'square';

/**
 * Determines how lines are rendered at intersections of line segments.
 * Possible values are mitre (sharp corner),  round (rounded corner), and bevel
 * diagonal corner).
 */
export type JoinType = 'bevel' | 'round' | 'miter';

/**
 * A LineSymbolizer describes the style representation of LINESTRING data.
 */
export interface LineSymbolizer extends BaseSymbolizer {
  kind: 'Line';
  blur?: Expression<number>;
  /**
   * The Captype for the LineSymbolizer.
   */
  cap?: Expression<CapType>;
  /**
   * Encodes a dash pattern as an array of numbers. Odd-indexed numbers (first,
   * third, etc) determine the length in pixels to draw the line, and even-indexed
   * numbers (second, fourth, etc) determine the length in pixels to blank out
   * the line. Default is an unbroken line.
   */
  dasharray?: Expression<number>[];
  /**
   * Number of pixels into the dasharray to offset the drawing of the dash,
   * used to shift the location of the lines and gaps in a dash.
   */
  dashOffset?: Expression<number>;
  /**
   * Draws a line casing outside of a line's actual path. Value indicates the
   * width of the inner gap (pixels if gapWidthUnit is not defined).
   */
  gapWidth?: Expression<number>;
  /**
   * Unit to use for the gapWidth.
   */
  gapWidthUnit?: DistanceUnit;
  /**
   * Defines a gradient with which to color a line feature.
   */
  gradient?: any[];
  /**
   * Renders the line with a repeated linear PointSymbolizer.
   */
  graphicStroke?: PointSymbolizer;
  /**
   * Renders the pixels of the line with a repeated pattern.
   */
  graphicFill?: PointSymbolizer;
  /**
   * Size of the additional area around the repeated graphic fill symbolizer.
   */
  graphicFillPadding?: [Expression<number>, Expression<number>];
  /**
   * The JoinType for the LineSymbolizer.
   */
  join?: Expression<JoinType>;
  /**
   * Used to automatically convert miter joins to bevel joins for sharp angles.
   */
  miterLimit?: Expression<number>;
  /**
   * If present, it makes the renderer draw a line parallel to the original one,
   * at the given distance. When applied on lines, positive values generate a
   * parallel line on the left hand side, negative values on the right hand side.
   */
  perpendicularOffset?: Expression<number>;
  /**
   * Used to automatically convert round joins to miter joins for shallow angles.
   */
  roundLimit?: Expression<number>;
  /**
   * Distance between two symbol anchors (pixels if spacingUnit is not defined).
   */
  spacing?: Expression<number>;
  /**
   * Unit to use for the spacing.
   * 'em' -> fontsize
   */
  spacingUnit?: DistanceUnit | 'em';
  /**
   * The width of the Line (pixels if widthUnit is not defined).
   */
  width?: Expression<number>;
  /**
   * Unit to use for the width.
   */
  widthUnit?: DistanceUnit;
}

/**
 * Operators used for Point symbolization.
 */
export type PointSymbolizer = IconSymbolizer | MarkSymbolizer | TextSymbolizer;

/**
 * A single entry for the ColorMap.
 */
export interface ColorMapEntry {
  color: Expression<string>;
  quantity?: Expression<number>;
  label?: Expression<string>;
  opacity?: Expression<number>;
}

/**
 * The Types that are allowed in a ColorMap.
 */
export type ColorMapType = 'ramp' | 'intervals' | 'values';

/**
 * A ColorMap defines the color values for the pixels of a raster image.
 */
export interface ColorMap {
  type: Expression<ColorMapType>;
  colorMapEntries?: ColorMapEntry[];
  extended?: Expression<boolean>;
}

/**
 * The possible types of contrast enhancement.
 */
export type EnhancementType = 'normalize' | 'histogram';

/**
 * A ContrastEnhancement defines how the contrast of image data should be enhanced.
 */
export interface ContrastEnhancement {
  enhancementType?: Expression<EnhancementType>;
  gammaValue?: Expression<number>;
}

/**
 * A Channel defines the properties for a color channel.
 */
export interface Channel {
  sourceChannelName?: Expression<string>;
  contrastEnhancement?: ContrastEnhancement;
}

/**
 * A RGBChannel defines how dataset bands are mapped to image color channels.
 */
export interface RGBChannel {
  redChannel: Channel;
  blueChannel: Channel;
  greenChannel: Channel;
}

/**
 * A GrayChannel defines how a single dataset band is mapped to a grayscale channel.
 */
export interface GrayChannel {
  grayChannel: Channel;
}

export type ChannelSelection = RGBChannel | GrayChannel;

/**
 * The possible resampling methods.
 */
export type ResamplingType = 'linear' | 'nearest';

/**
 * A RasterSymbolizer defines the style representation of RASTER data.
 */
export interface RasterSymbolizer {
  kind: 'Raster';
  /**
   * Defines whether the Symbolizer should be visible or not.
   */
  visibility?: Expression<boolean>;
  /**
   * Determines the total opacity for the Symbolizer.
   * A value between 0 and 1. 0 is none opaque and 1 is fully opaque.
   */
  opacity?: Expression<number>;
  /**
   * Defines the color values for the pixels of a raster image,
   * as either color gradients, or a mapping of specific values to fixed colors.
   */
  colorMap?: ColorMap;
  /**
   * Specifies how dataset bands are mapped to image color channels.
   */
  channelSelection?: ChannelSelection;
  /**
   * Can be used to adjust the relative brightness of the image data.
   */
  contrastEnhancement?: ContrastEnhancement;
  hueRotate?: Expression<number>;
  brightnessMin?: Expression<number>;
  brightnessMax?: Expression<number>;
  saturation?: Expression<number>;
  contrast?: Expression<number>;
  resampling?: Expression<ResamplingType>;
  fadeDuration?: Expression<number>;
}

/**
 * All operators.
 */
export type Symbolizer = PointSymbolizer | LineSymbolizer | FillSymbolizer | RasterSymbolizer | TextSymbolizer;

/**
 * A Rule combines a specific amount of data (defined by a Filter and a
 * ScaleDenominator) and an associated Symbolizer.
 */
export interface Rule {
  name: string;
  filter?: Filter;
  scaleDenominator?: ScaleDenominator;
  symbolizers: Symbolizer[];
  /**
   * If true, the rule will be applied as an else-rule, meaning that it will be
   * applied to all features that do not match any previous rules of the same rule set.
   * If an else-rule has a provided scaleDenominator, it will only be applied
   * to features that do not match any previous rules of the same rule set and are
   * in the scale range defined by the scaleDenominator.
   * If an else-rule has no scaleDenominator, it will be applied to all features
   * that do not match any previous rules of the same rule set, regardless of the scale.
   * If an else-rule has its own filter specified, it will only be applied to
   * features that do not match any previous rules of the same rule set and match the
   * filter itself.
   */
  elseRule?: boolean;
}

/**
 * The Style is the main interface and the root for all other interfaces.
 */
export interface Style {
  name: string;
  rules: Rule[];
  metadata?: Record<string, any>;
}

/**
 * Interface for defining unsupported properties in the parsers.
 */
export interface UnsupportedProperties {
  ScaleDenominator?: SupportDef;
  Filter?: SupportDef | {
    '&&'?: SupportDef;
    '!'?: SupportDef;
    '||'?: SupportDef;
    '>'?: SupportDef;
    '>='?: SupportDef;
    '=='?: SupportDef;
    '<'?: SupportDef;
    '<='?: SupportDef;
    '!='?: SupportDef;
    '*='?: SupportDef;
  };
  Symbolizer?: SupportDef | {
    LineSymbolizer?: SupportDef | {
      [key in keyof Required<LineSymbolizer>]?: SupportDef
    };
    FillSymbolizer?: SupportDef | {
      [key in keyof Required<FillSymbolizer>]?: SupportDef
    };
    MarkSymbolizer?: SupportDef | {
      [key in keyof Required<MarkSymbolizer>]?: SupportDef
    };
    IconSymbolizer?: SupportDef | {
      [key in keyof Required<IconSymbolizer>]?: SupportDef
    };
    TextSymbolizer?: SupportDef | {
      [key in keyof Required<TextSymbolizer>]?: SupportDef
    };
    RasterSymbolizer?: SupportDef | {
      [key in keyof Required<RasterSymbolizer>]?: SupportDef
    };
  };
  Function?: SupportDef | Partial<Record<GeoStylerFunction['name'], SupportDef>>;
}

/**
 * Level of support for a functionality.
 */
export type SupportLevel = 'partial' | 'none';

/**
 * Detailed information about the support of a functionality.
 * Can contain an info text.
 */
export interface SupportInfo {
  support: SupportLevel;
  info?: string;
}

/**
 * Defines in which way a functionality is supported.
 */
export type SupportDef = SupportInfo | SupportLevel;

/**
 * The Result of the readStyle function of a StyleParser.
 */
export interface ReadStyleResult {
  /**
   * A list of warnings occured while reading the stlye.
   */
  warnings?: string[];
  /**
   * A list of unsupportedProperties used while reading the style.
   */
  unsupportedProperties?: UnsupportedProperties;
  /**
   * The geostyler-style as read by the parser.
   */
  output?: Style;
  /**
   * A list of errors occured while reading the style.
   */
  errors?: Error[];
}

/**
 * The Result of the writeStyle function of a StyleParser.
 */
export interface WriteStyleResult<T = any> {
  /**
   * A list of warnings occured while writing the style.
   */
  warnings?: string[];
  /**
   * A list of unsupportedProperties used while writing the style.
   */
  unsupportedProperties?: UnsupportedProperties;
  /**
   * The target-style as written by the parser.
   */
  output?: T;
  /**
   * A list of errors occured while writing the style.
   */
  errors?: Error[];
}

/**
 * Interface, which has to be implemented by all GeoStyler style parser classes.
 */
export interface StyleParser<T = any> {
  /**
   * The name of the Parser
   */
  title: string;

  /**
   * Object specifying which properties are not or just partially supported.
   */
  unsupportedProperties?: UnsupportedProperties;

  /**
   * Parses the inputStyle and transforms it to the GeoStyler Style
   *
   * @param inputStyle
   */
  readStyle(inputStyle: T): Promise<ReadStyleResult>;

  /**
   * Reads the GeoStyler Style and transforms it to the target Style
   * representation.
   *
   * @param geoStylerStyle Style
   */
  writeStyle(geoStylerStyle: Style): Promise<WriteStyleResult<T>>;

  /**
   * Parses an input Rule and transforms it to a GeoStyler Rule
   *
   * @param inputRule
   */
  readRule?(inputRule: any): Promise<Rule>;

  /**
   * Reads a GeoStyler Rule and transforms it to a target Rule
   * representation.
   *
   * @param geoStylerRule Rule
   */
  writeRule?(geoStylerRule: Rule): Promise<any>;

  /**
   * Parses an input Filter and transforms it to a GeoStyler Filter
   *
   * @param inputFilter
   */
  readFilter?(inputFilter: any): Promise<Filter>;

  /**
   * Reads a GeoStyler Filter and transforms it to a target Filter
   * representation.
   *
   * @param geoStylerFilter Filter
   */
  writeFilter?(geoStylerFilter: Filter): Promise<any>;

  /**
   * Parses an input ScaleDenominator and transforms it to a GeoStyler
   * ScaleDenominator
   *
   * @param inputScaleDenominator
   */
  readScaleDenominator?(inputScaleDenominator: any): Promise<ScaleDenominator>;

  /**
   * Reads a GeoStyler ScaleDenominator and transforms it to a target
   * ScaleDenominator representation
   *
   * @param geoStylerScaleDenominator ScaleDenominator
   */
  writeScaleDenominator?(geoStylerScaleDenominator: ScaleDenominator): Promise<any>;

  /**
   * Parses an input Symbolizer and transforms it to a GeoStyler Symbolizer
   *
   * @param inputSymbolizer
   */
  readSymbolizer?(inputSymbolizer: any): Promise<Symbolizer>;

  /**
   * Reads a GeoStyler Symbolizer and transforms it to a target Symbolizer
   * representation
   *
   * @param geoStylerSymbolizer Symbolizer
   */
  writeSymbolizer?(geoStylerSymbolizer: Symbolizer): Promise<any>;
}
