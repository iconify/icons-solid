import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qw6i6cbdk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="qw6i6cbdk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:spotify-solid"} {...others} />);
}

export default Component;
