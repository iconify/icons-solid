import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dhrd1nb3m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dhrd1nb3m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-sheet-2"} {...others} />);
}

export default Component;
