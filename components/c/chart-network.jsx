import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybyu4nbuy.css';
import '../../css/z/z-b9c9wdn.css';
import '../../css/l/lld_7_y9g.css';
import '../../css/n/njz0rkban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ybyu4nbuy"/><path class="z-b9c9wdn"/><path class="lld_7_y9g"/><path class="njz0rkban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-network"} {...others} />);
}

export default Component;
