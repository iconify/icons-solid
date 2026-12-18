import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eauapfbfe.css';
import '../../css/f/fg3rcjxvy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eauapfbfe"/><path class="fg3rcjxvy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-square-broken-contrast"} {...others} />);
}

export default Component;
