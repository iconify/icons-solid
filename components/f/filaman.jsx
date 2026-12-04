import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pnp7p-ftn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pnp7p-ftn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:filaman"} {...others} />);
}

export default Component;
