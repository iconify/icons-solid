import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kfsk548kw.css';
import '../../css/b/b1gvgzbss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="kfsk548kw"/><path class="b1gvgzbss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cursor-2"} {...others} />);
}

export default Component;
