import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ui3zn1a5i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ui3zn1a5i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:settings-6"} {...others} />);
}

export default Component;
