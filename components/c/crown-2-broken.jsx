import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ouoldqbww.css';
import '../../css/u/u5u66gjqm.css';
import '../../css/f/ffwp7bb9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ouoldqbww"/><path class="u5u66gjqm"/><path class="ffwp7bb9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crown-2-broken"} {...others} />);
}

export default Component;
