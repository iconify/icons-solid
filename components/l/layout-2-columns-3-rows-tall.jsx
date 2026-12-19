import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o7mvyzbct.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o7mvyzbct"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-2-columns-3-rows-tall"} {...others} />);
}

export default Component;
