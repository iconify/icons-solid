import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/k/kd2nhv--c.css';
import '../../css/a/aiaoxcj2e.css';
import '../../css/g/g7zl5n10j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="kd2nhv--c"/><path class="aiaoxcj2e"/><path class="g7zl5n10j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-dashboard"} {...others} />);
}

export default Component;
