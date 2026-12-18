import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/h/hrfs_43nb.css';
import '../../css/r/r9qyii2ku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="hrfs_43nb"/><path class="r9qyii2ku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-warning"} {...others} />);
}

export default Component;
