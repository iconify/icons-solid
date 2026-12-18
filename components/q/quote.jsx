import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uewga4hzu.css';
import '../../css/i/i9eogeb0c.css';
import '../../css/a/aylkdmi6y.css';
import '../../css/x/xn2idcb-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uewga4hzu"/><path class="i9eogeb0c"/><path class="aylkdmi6y"/><path class="xn2idcb-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:quote"} {...others} />);
}

export default Component;
