import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gew-8acxd.css';
import '../../css/b/butdacb5g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gew-8acxd"/><path class="butdacb5g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:plus-square-contrast"} {...others} />);
}

export default Component;
