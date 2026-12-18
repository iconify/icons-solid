import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jgveknx6m.css';
import '../../css/e/eb6ap9byv.css';
import '../../css/z/z_6rxid7c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jgveknx6m"/><path class="eb6ap9byv"/><path class="z_6rxid7c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:toggle-on-contrast"} {...others} />);
}

export default Component;
