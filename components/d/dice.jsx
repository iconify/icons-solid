import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/x/xh53g488y.css';
import '../../css/s/s2j8_ohki.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/c/cng45s7lr.css';
import '../../css/k/kx60iob4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="xh53g488y"/><path class="s2j8_ohki"/><path class="od2rfnbhy"/><path class="cng45s7lr"/><path class="kx60iob4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dice"} {...others} />);
}

export default Component;
