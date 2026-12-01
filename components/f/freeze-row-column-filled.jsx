import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oii1ugb0i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oii1ugb0i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:freeze-row-column-filled"} {...others} />);
}

export default Component;
