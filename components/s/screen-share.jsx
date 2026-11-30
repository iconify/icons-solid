import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hikrnvbho.css';
import '../../css/c/cetl_bc9d.css';
import '../../css/p/pk3yb3bqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hikrnvbho"/><path class="cetl_bc9d"/><path class="pk3yb3bqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:screen-share"} {...others} />);
}

export default Component;
