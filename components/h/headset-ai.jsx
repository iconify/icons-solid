import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lmtnrdb8h.css';
import '../../css/v/v3ckbxsfa.css';
import '../../css/o/o4voz9bsr.css';
import '../../css/q/qihwms0fk.css';
import '../../css/m/mnazy96fr.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lmtnrdb8h"/><path class="v3ckbxsfa"/><path class="o4voz9bsr"/><path class="qihwms0fk"/><path class="mnazy96fr"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headset-ai"} {...others} />);
}

export default Component;
