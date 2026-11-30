import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/h/h0olanbwb.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/o/oz62puhki.css';
import '../../css/q/qd5xc5bzb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="asi6h5wiw"/><path class="h0olanbwb"/><path class="yvwbi-etd"/><path class="asi6h5wiw"/><path class="oz62puhki"/><path class="qd5xc5bzb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hard-drive-upload-duotone"} {...others} />);
}

export default Component;
