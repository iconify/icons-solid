import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b368kcbks.css';
import '../../css/v/v-4ig6aev.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b368kcbks"/><path class="v-4ig6aev"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:package-01-duo-stroke"} {...others} />);
}

export default Component;
