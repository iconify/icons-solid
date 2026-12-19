import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uf9kwfb-n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uf9kwfb-n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-items-stretch"} {...others} />);
}

export default Component;
