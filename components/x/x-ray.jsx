import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/h/hl-gnrjdv.css';
import '../../css/h/hbs58gv3l.css';
import '../../css/a/ajrv5l9ml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="hl-gnrjdv"/><path class="hbs58gv3l"/><path class="ajrv5l9ml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:x-ray"} {...others} />);
}

export default Component;
