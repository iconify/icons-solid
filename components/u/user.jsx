import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jsjk4qb8f.css';
import '../../css/b/b1x49zbdg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jsjk4qb8f"/><path class="b1x49zbdg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user"} {...others} />);
}

export default Component;
