import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gdq2i_--g.css';

const viewBox = {"width":1252,"height":757.78};
const content = `<path class="gdq2i_--g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg:docker-new"} {...others} />);
}

export default Component;
