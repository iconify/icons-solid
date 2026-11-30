import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k--jzabvd.css';
import '../../css/v/vkt1ndbkw.css';
import '../../css/v/vmi_1abjz.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/m/m-iq4pk0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k--jzabvd"/><path class="vkt1ndbkw"/><path class="vmi_1abjz"/><path class="pa_4e3bgz"/><path class="mcy1d9ynx"/><path class="m-iq4pk0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gallery-filled"} {...others} />);
}

export default Component;
