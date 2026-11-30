import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/beu2sd1ti.css';
import '../../css/y/ywn003bxn.css';
import '../../css/v/v9d5l7bxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="beu2sd1ti"/><path class="ywn003bxn"/><path class="v9d5l7bxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paint-bucket"} {...others} />);
}

export default Component;
