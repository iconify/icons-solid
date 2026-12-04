import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tau65vv0w.css';
import '../../css/u/u4za1ptwl.css';
import '../../css/q/q1noqbdow.css';
import '../../css/v/v_eauvt3k.css';

const viewBox = {"width":1000,"height":193.744};
const content = `<path class="tau65vv0w"/><path class="u4za1ptwl"/><path class="q1noqbdow"/><path class="v_eauvt3k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:rolling-stone"} {...others} />);
}

export default Component;
