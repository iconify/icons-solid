import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lth5j4bso.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lth5j4bso"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:collapse-chevrons-lines-horiz"} {...others} />);
}

export default Component;
