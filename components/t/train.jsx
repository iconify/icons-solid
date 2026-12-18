import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gffrksz8o.css';
import '../../css/f/focvt7vwv.css';
import '../../css/j/jvovdxbdw.css';
import '../../css/b/be9y6lbkp.css';
import '../../css/o/o99c-bcea.css';
import '../../css/c/c6tipibwe.css';
import '../../css/b/bo7udmbok.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gffrksz8o"/><path class="focvt7vwv"/><path class="jvovdxbdw"/><path class="be9y6lbkp"/><path class="o99c-bcea"/><path class="c6tipibwe"/><path class="bo7udmbok"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:train"} {...others} />);
}

export default Component;
