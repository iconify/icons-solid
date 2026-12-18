import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a-m73rbey.css';
import '../../css/t/tbw7m38np.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a-m73rbey"/><path class="tbw7m38np"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-on"} {...others} />);
}

export default Component;
