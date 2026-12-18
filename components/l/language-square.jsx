import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsznuqthu.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/j/j213wmqid.css';
import '../../css/a/ag3ikwbww.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nsznuqthu"/><path class="iej2f4b_j"/><path class="j213wmqid"/><path class="ag3ikwbww"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:language-square"} {...others} />);
}

export default Component;
