import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/ci6n3tj_z.css';
import '../../css/y/yzuwhcvve.css';
import '../../css/u/u0987s4hc.css';
import '../../css/r/rhpau6xnz.css';
import '../../css/c/cvj4qwjqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ci6n3tj_z"/><path class="yzuwhcvve"/><path class="u0987s4hc"/><path class="rhpau6xnz"/><path class="cvj4qwjqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:illustrator-broken"} {...others} />);
}

export default Component;
