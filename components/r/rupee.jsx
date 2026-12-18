import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u285m3b2u.css';
import '../../css/n/nec5kqbhb.css';
import '../../css/o/o06vi21ma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u285m3b2u"/><path class="nec5kqbhb"/><path class="o06vi21ma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rupee"} {...others} />);
}

export default Component;
