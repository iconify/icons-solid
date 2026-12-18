import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9nfg8b3o.css';
import '../../css/e/eiv5-dcvu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r9nfg8b3o"/><path class="eiv5-dcvu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-big-up-contrast"} {...others} />);
}

export default Component;
