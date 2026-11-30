import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/agcsvqbeo.css';
import '../../css/v/vpt6twbaf.css';
import '../../css/i/i87dk9b2q.css';
import '../../css/s/suj779vxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="agcsvqbeo"/><path class="vpt6twbaf"/><path class="i87dk9b2q"/><path class="suj779vxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:history"} {...others} />);
}

export default Component;
