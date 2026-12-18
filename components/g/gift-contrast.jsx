import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y0a497b-u.css';
import '../../css/x/xi1ru2bva.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y0a497b-u"/><path class="xi1ru2bva"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:gift-contrast"} {...others} />);
}

export default Component;
