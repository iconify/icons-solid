import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bff72ubqx.css';
import '../../css/h/hnqbfgbcj.css';
import '../../css/z/zvorunf1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bff72ubqx"/><path class="hnqbfgbcj"/><path class="zvorunf1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:circle-arrow-right"} {...others} />);
}

export default Component;
