import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a8bpyzb4f.css';
import '../../css/y/y-zguhbdu.css';
import '../../css/z/zdlw8sg8u.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a8bpyzb4f"/><path class="wm-k y-zguhbdu"/><path class="wm-a zdlw8sg8u"/><path class="wm-deco xc_je6bwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:timer-reset"} {...others} />);
}

export default Component;
