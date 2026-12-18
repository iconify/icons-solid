import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/exv00v69t.css';
import '../../css/e/e0qj0ms2j.css';
import '../../css/a/a6kpz0bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="exv00v69t"/><path class="e0qj0ms2j"/><path class="a6kpz0bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-foldable-2"} {...others} />);
}

export default Component;
