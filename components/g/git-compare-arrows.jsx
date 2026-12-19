import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aowma5bxa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aowma5bxa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:git-compare-arrows"} {...others} />);
}

export default Component;
