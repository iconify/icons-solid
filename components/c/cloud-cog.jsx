import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/itwnogb2i.css';
import '../../css/e/ecy14mest.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="itwnogb2i"/><path class="ecy14mest"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-cog"} {...others} />);
}

export default Component;
