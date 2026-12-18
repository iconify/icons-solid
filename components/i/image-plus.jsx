import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzp9vnbao.css';
import '../../css/s/sozjuj7se.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/x/xzic5zd6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zzp9vnbao"/><path class="sozjuj7se"/><path class="tgic7sbbo"/><path class="xzic5zd6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-plus"} {...others} />);
}

export default Component;
