import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nufl4yb2f.css';
import '../../css/z/z7zy-h89y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nufl4yb2f"/><path class="z7zy-h89y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-left-contrast"} {...others} />);
}

export default Component;
