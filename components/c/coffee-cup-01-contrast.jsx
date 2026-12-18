import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jwsaofb9e.css';
import '../../css/q/qy37gyb6a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jwsaofb9e"/><path class="qy37gyb6a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:coffee-cup-01-contrast"} {...others} />);
}

export default Component;
