import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a5qsp3b6z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a5qsp3b6z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-thermometer-solid"} {...others} />);
}

export default Component;
