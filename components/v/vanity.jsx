import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zxfvfsb0l.css';
import '../../css/v/v4ug-cbgs.css';
import '../../css/s/s-45s0bxj.css';
import '../../css/h/h55e01bow.css';
import '../../css/b/bwc4gykcz.css';
import '../../css/h/h39zg4bzb.css';
import '../../css/b/b13y8v-ss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><circle class="zxfvfsb0l"/><path class="v4ug-cbgs"/><path class="s-45s0bxj"/><path class="h55e01bow"/><path class="bwc4gykcz"/><path class="h39zg4bzb"/><path class="b13y8v-ss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:vanity"} {...others} />);
}

export default Component;
