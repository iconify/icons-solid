import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/weqce3wtk.css';
import '../../css/y/y7fkxxa2x.css';
import '../../css/c/cet5dpbrp.css';
import '../../css/y/y7oo57bke.css';
import '../../css/g/gudbbopjh.css';
import '../../css/v/v1keohrhn.css';
import '../../css/c/ca_muc7bg.css';
import '../../css/s/sr24b4bhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="weqce3wtk wm-shadow"/><path class="wm-s y7fkxxa2x"/><path class="cet5dpbrp wm-shadow"/><path class="y7oo57bke"/><path class="gudbbopjh"/><path class="v1keohrhn wm-s"/><path class="ca_muc7bg wm-s"/><path class="sr24b4bhq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:jingle-bells"} {...others} />);
}

export default Component;
