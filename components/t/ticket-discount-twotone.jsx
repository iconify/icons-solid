import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/u/uef-92bfw.css';
import '../../css/g/gavzipomq.css';
import '../../css/r/rnkgo4jyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="uef-92bfw"/><path class="gavzipomq"/><path class="rnkgo4jyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-discount-twotone"} {...others} />);
}

export default Component;
