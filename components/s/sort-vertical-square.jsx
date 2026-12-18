import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/o/osfpkcccf.css';
import '../../css/u/u27d8f24v.css';
import '../../css/y/y04ly7bcz.css';
import '../../css/t/tl9ot-bao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="osfpkcccf"/><path class="u27d8f24v"/><path class="y04ly7bcz"/><path class="tl9ot-bao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-vertical-square"} {...others} />);
}

export default Component;
