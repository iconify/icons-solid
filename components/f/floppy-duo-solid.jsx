import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5n295b8s.css';
import '../../css/r/rxr7k3blo.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="l5n295b8s"/><path class="rxr7k3blo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:floppy-duo-solid"} {...others} />);
}

export default Component;
