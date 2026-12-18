import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dby81cc8a.css';
import '../../css/v/vkyv0yewb.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';
import '../../css/c/cu9zrmbzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dby81cc8a"/><path class="vkyv0yewb"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/><path class="cu9zrmbzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microphone-2"} {...others} />);
}

export default Component;
