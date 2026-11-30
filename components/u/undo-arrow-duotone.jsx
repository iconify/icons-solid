import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m4i7gdlws.css';
import '../../css/k/kj-aqilaz.css';
import '../../css/y/ytn63gonz.css';
import '../../css/z/z6fmb5bmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m4i7gdlws"/><path class="kj-aqilaz"/><path class="ytn63gonz"/><path class="z6fmb5bmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:undo-arrow-duotone"} {...others} />);
}

export default Component;
