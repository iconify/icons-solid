import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vapz91r3m.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="vapz91r3m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg:yadisk"} {...others} />);
}

export default Component;
