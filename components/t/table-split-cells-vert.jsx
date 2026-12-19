import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bzmxl-bta.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bzmxl-bta"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-split-cells-vert"} {...others} />);
}

export default Component;
