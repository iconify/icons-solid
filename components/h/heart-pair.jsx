import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kcp-kjbnt.css';
import '../../css/v/vu98xknnd.css';
import '../../css/l/ldpt-zgyy.css';
import '../../css/h/h8jdjyv6u.css';
import '../../css/v/vq2npok8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="kcp-kjbnt wm-shadow"/><path class="vu98xknnd wm-shadow"/><path class="ldpt-zgyy"/><path class="h8jdjyv6u"/><path class="vq2npok8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:heart-pair"} {...others} />);
}

export default Component;
