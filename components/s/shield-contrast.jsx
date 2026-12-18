import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/goy4qubnr.css';
import '../../css/b/bk8o15b4j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="goy4qubnr"/><path class="bk8o15b4j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shield-contrast"} {...others} />);
}

export default Component;
