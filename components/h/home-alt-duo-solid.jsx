import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v8wjctl0l.css';
import '../../css/h/hld_5ccvz.css';
import '../../css/f/f00cqtphf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v8wjctl0l"/><path class="hld_5ccvz"/><path class="f00cqtphf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-alt-duo-solid"} {...others} />);
}

export default Component;
