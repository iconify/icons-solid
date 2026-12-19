import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x-qe8ubul.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x-qe8ubul"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-split-cells-horiz"} {...others} />);
}

export default Component;
