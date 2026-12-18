import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gpqlajb2w.css';
import '../../css/t/ttv1qwbjn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gpqlajb2w"/><path class="ttv1qwbjn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:paint-brush-duo-solid"} {...others} />);
}

export default Component;
