import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmbk_8d3l.css';
import '../../css/x/xzu7r314a.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmbk_8d3l"/><path class="xzu7r314a"/><path class="xcoxr1bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-top"} {...others} />);
}

export default Component;
